from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# RapidAPI configuration
RAPIDAPI_KEY = os.getenv('RAPIDAPI_KEY')
RAPIDAPI_HOST = 'google-translate113.p.rapidapi.com'

@app.route('/api/translate', methods=['POST'])
def translate_text():
    try:
        data = request.get_json()

        if not data or 'text' not in data or 'target_language' not in data:
            return jsonify({'error': 'Missing required fields: text and target_language'}), 400

        text = data['text']
        target_language = data['target_language']

        if not text.strip():
            return jsonify({'error': 'Text cannot be empty'}), 400

        # RapidAPI Google Translate endpoint
        url = f"https://{RAPIDAPI_HOST}/api/v1/translator/text"

        payload = {
            "from": "en",
            "to": target_language,
            "text": text
        }

        headers = {
            "content-type": "application/x-www-form-urlencoded",
            "X-RapidAPI-Key": RAPIDAPI_KEY,
            "X-RapidAPI-Host": RAPIDAPI_HOST
        }

        response = requests.post(url, data=payload, headers=headers)

        if response.status_code == 200:
            result = response.json()
            translated_text = result.get('trans', '')

            return jsonify({
                'success': True,
                'translated_text': translated_text,
                'source_language': 'en',
                'target_language': target_language
            })
        else:
            return jsonify({
                'error': f'Translation service error: {response.status_code}',
                'details': response.text
            }), response.status_code

    except Exception as e:
        return jsonify({'error': f'Server error: {str(e)}'}), 500

@app.route('/api/languages', methods=['GET'])
def get_supported_languages():
    """Return list of supported languages"""
    languages = {
        'es': 'Spanish',
        'fr': 'French',
        'de': 'German',
        'it': 'Italian',
        'pt': 'Portuguese',
        'ru': 'Russian',
        'ja': 'Japanese',
        'ko': 'Korean',
        'zh': 'Chinese (Simplified)',
        'ar': 'Arabic',
        'hi': 'Hindi',
        'nl': 'Dutch',
        'sv': 'Swedish',
        'da': 'Danish',
        'no': 'Norwegian',
        'fi': 'Finnish',
        'pl': 'Polish',
        'tr': 'Turkish',
        'he': 'Hebrew',
        'th': 'Thai',
        'vi': 'Vietnamese',
        'id': 'Indonesian',
        'ms': 'Malay',
        'tl': 'Filipino'
    }

    return jsonify({'languages': languages})

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'service': 'translator-api'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)