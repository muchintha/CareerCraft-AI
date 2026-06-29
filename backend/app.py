from flask import Flask
from flask_cors import CORS
from routes.upload import upload_bp
from routes.analyze import analyze_bp
from routes.recommendation import recommendation_bp
from routes.chat import chat_bp
from config import CORS_ORIGINS, FLASK_DEBUG, MAX_CONTENT_LENGTH

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = MAX_CONTENT_LENGTH
CORS(app, resources={r"/*": {'origins': CORS_ORIGINS}})

app.register_blueprint(upload_bp, url_prefix='')
app.register_blueprint(analyze_bp, url_prefix='')
app.register_blueprint(recommendation_bp, url_prefix='')
app.register_blueprint(chat_bp, url_prefix='')


@app.route('/api/health', methods=['GET'])
def health():
    return {'status': 'ok'}


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=FLASK_DEBUG)
