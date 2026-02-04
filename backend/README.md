# Translator Backend

Flask API for text translation using RapidAPI Google Translate service.

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate the virtual environment:
```bash
venv\Scripts\activate  # Windows
# or
source venv/bin/activate  # Linux/Mac
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create a `.env` file and add your RapidAPI key:
```
RAPIDAPI_KEY=your_rapidapi_key_here
```

Get your API key from: https://rapidapi.com/googlecloud/api/google-translate113

5. Run the application:
```bash
python app.py
```

The API will be available at `http://localhost:5000`

## API Endpoints

- `POST /api/translate` - Translate text
- `GET /api/languages` - Get supported languages
- `GET /health` - Health check

### Translate Endpoint

Request body:
```json
{
  "text": "Hello world",
  "target_language": "es"
}
```

Response:
```json
{
  "success": true,
  "translated_text": "Hola mundo",
  "source_language": "en",
  "target_language": "es"
}
```