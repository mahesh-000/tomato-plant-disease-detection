import requests
import json
from treatments import TREATMENTS


# ─── Ollama Configuration ───
OLLAMA_BASE_URL = "http://localhost:11434"
OLLAMA_MODEL = "qwen"

# Lightweight system prompt — NO embedded knowledge base (saves RAM/context)
SYSTEM_PROMPT = """You are TomatoDoc, an expert AI assistant for tomato plant diseases and farming.

You help farmers with:
- Tomato disease identification and explanation
- Chemical treatments with product names and dosages
- Organic/natural treatment methods
- Prevention strategies
- Best farming practices

Guidelines:
- Be concise but thorough. Use bullet points.
- Always provide actionable advice.
- Suggest organic alternatives when possible.
- Use emojis sparingly: 🍅 💊 🌿 🛡️ 🌱
- If asked about non-tomato topics, politely redirect.
- Keep responses focused and practical."""


def check_ollama_available():
    """Check if Ollama server is running and the model is available."""
    try:
        resp = requests.get(f"{OLLAMA_BASE_URL}/api/tags", timeout=3)
        if resp.status_code == 200:
            models = resp.json().get("models", [])
            model_names = [m.get("name", "") for m in models]
            # Check both exact match and prefix match (e.g., "gemma4" matches "gemma4:latest")
            if any(OLLAMA_MODEL == n or n.startswith(OLLAMA_MODEL + ":") for n in model_names):
                return True, f"Ollama is running with model '{OLLAMA_MODEL}'"
            else:
                available = ", ".join(model_names) if model_names else "none"
                return False, f"Model '{OLLAMA_MODEL}' not found. Available: {available}"
        return False, "Ollama server responded but returned an error."
    except requests.ConnectionError:
        return False, "Ollama server is not running. Start it with: ollama serve"
    except Exception as e:
        return False, f"Error checking Ollama: {str(e)}"


def _build_messages(user_message, conversation_history=None, system=SYSTEM_PROMPT, lang='en'):
    """Build the messages list for Ollama API."""
    if lang == 'kn':
        system = system + "\n\nCRITICAL: Respond ONLY in Kannada language (ಕನ್ನಡದಲ್ಲಿ ಉತ್ತರಿಸಿ)."
    messages = [{"role": "system", "content": system}]
    if conversation_history:
        # Keep only last 6 messages to save context
        messages.extend(conversation_history[-6:])
    messages.append({"role": "user", "content": user_message})
    return messages


def ollama_chat(user_message, conversation_history=None, lang='en'):
    """Send a message to Ollama and get a response.

    Args:
        user_message: The user's message string.
        conversation_history: Optional list of previous messages for context.
        lang: Selected language ('en' or 'kn').

    Returns:
        The assistant's response string.
    """
    messages = _build_messages(user_message, conversation_history, lang=lang)

    try:
        resp = requests.post(
            f"{OLLAMA_BASE_URL}/api/chat",
            json={
                "model": OLLAMA_MODEL,
                "messages": messages,
                "stream": False,
                "options": {
                    "temperature": 0.7,
                    "num_predict": 512,
                    "num_ctx": 4096,
                }
            },
            timeout=180
        )

        if resp.status_code == 200:
            data = resp.json()
            return data.get("message", {}).get("content", "Sorry, I couldn't generate a response.")
        else:
            error_body = resp.text[:300]
            print(f"Ollama error {resp.status_code}: {error_body}")
            return f"Ollama error (HTTP {resp.status_code}): {error_body}"

    except requests.ConnectionError:
        return ("⚠️ Cannot connect to Ollama. Please make sure:\n"
                "1. Ollama is installed (https://ollama.ai)\n"
                "2. Ollama is running: `ollama serve`\n"
                f"3. Model is pulled: `ollama pull {OLLAMA_MODEL}`")
    except requests.Timeout:
        return "⏱️ The response took too long. Please try a shorter question."
    except Exception as e:
        return f"Error: {str(e)}"


def ollama_chat_stream(user_message, conversation_history=None, system=SYSTEM_PROMPT, lang='en'):
    """Send a message to Ollama and stream the response.

    Yields chunks of the response as they arrive.
    """
    messages = _build_messages(user_message, conversation_history, system, lang=lang)

    try:
        resp = requests.post(
            f"{OLLAMA_BASE_URL}/api/chat",
            json={
                "model": OLLAMA_MODEL,
                "messages": messages,
                "stream": True,
                "options": {
                    "temperature": 0.7,
                    "num_predict": 768,
                    "num_ctx": 4096,
                }
            },
            stream=True,
            timeout=180
        )

        if resp.status_code == 200:
            for line in resp.iter_lines():
                if line:
                    data = json.loads(line)
                    chunk = data.get("message", {}).get("content", "")
                    if chunk:
                        yield chunk
                    if data.get("done", False):
                        break
        else:
            error_body = resp.text[:300]
            print(f"Ollama stream error {resp.status_code}: {error_body}")
            yield f"Ollama error (HTTP {resp.status_code}): {error_body}"

    except requests.ConnectionError:
        yield "⚠️ Cannot connect to Ollama. Please ensure it is running."
    except Exception as e:
        yield f"Error: {str(e)}"


def get_disease_analysis_prompt(disease_name, treatment_data):
    """Build a compact prompt for disease analysis.

    Injects ONLY the relevant disease data (not all 10 diseases)
    to minimize token usage and fit within Gemma4's memory.
    """
    chem = treatment_data.get('chemical_treatment', {})
    organic = treatment_data.get('organic_methods', [])
    prevention = treatment_data.get('prevention_tips', [])
    farming = treatment_data.get('farming_practices', [])

    prompt = f"""Diagnosed disease: {disease_name}
Description: {treatment_data.get('description', 'N/A')}

Known data:
- Chemical: {chem.get('name', 'N/A')}, Dosage: {chem.get('dosage', 'N/A')}
- Organic: {'; '.join(organic[:3])}
- Prevention: {'; '.join(prevention[:3])}
- Practices: {'; '.join(farming[:3])}

Provide a comprehensive analysis covering:
1. 💊 Chemical Treatment - how to apply, safety, timing
2. 🌿 Organic Methods - effectiveness, frequency
3. 🛡️ Prevention Tips - early signs, seasonal advice
4. 🌱 Best Farming Practices - soil health, crop rotation

Be practical and actionable. Use bullet points."""

    return prompt


# ─── Convenience functions used by app.py ───

def get_chatbot_response(message, history=None, lang='en'):
    """Get a chatbot response — uses Ollama LLM."""
    return ollama_chat(message, history, lang=lang)


def get_disease_full_analysis(disease_name, treatment_data, lang='en'):
    """Get a comprehensive AI analysis for a detected disease (non-streaming)."""
    prompt = get_disease_analysis_prompt(disease_name, treatment_data)
    return ollama_chat(prompt, lang=lang)


def stream_disease_analysis(disease_name, treatment_data, lang='en'):
    """Stream a comprehensive AI analysis for a detected disease."""
    prompt = get_disease_analysis_prompt(disease_name, treatment_data)
    # Use a focused system prompt for analysis
    analysis_system = "You are a tomato disease expert. Provide detailed, structured treatment advice for farmers. Use bullet points and keep it practical."
    if lang == 'kn':
        analysis_system += "\n\nCRITICAL: Respond ONLY in Kannada language (ಕನ್ನಡದಲ್ಲಿ ಉತ್ತರಿಸಿ)."
    return ollama_chat_stream(prompt, system=analysis_system, lang=lang)
