from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Database Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///portfolio.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# MODELS
class Post(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    content = db.Column(db.Text, nullable=False)
    image_path = db.Column(db.String(500))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Event(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    date = db.Column(db.String(100))
    image_path = db.Column(db.String(500))

class Video(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    url = db.Column(db.String(500))

class Training(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    image_path = db.Column(db.String(500))

class Work(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    image_path = db.Column(db.String(500))

# Initialize Database
with app.app_context():
    db.create_all()

# ROUTES
@app.route('/')
def index():
    return jsonify({
        "status": "online",
        "message": "Binod Sharma Portfolio Backend is running",
        "endpoints": ["/api/dashboard/stats", "/api/posts", "/api/videos", "/api/events"]
    })

@app.route('/api/dashboard/stats', methods=['GET'])
def get_stats():
    return jsonify({
        "posts": Post.query.count(),
        "videos": Video.query.count(),
        "events": Event.query.count(),
        "upcoming": Event.query.count(), # Simplify for demo
        "training": Training.query.count(),
        "work": Work.query.count()
    })

@app.route('/api/posts', methods=['GET', 'POST'])
def manage_posts():
    if request.method == 'POST':
        data = request.json
        new_post = Post(title=data['title'], content=data['content'], image_path=data.get('image_path'))
        db.session.add(new_post)
        db.session.commit()
        return jsonify({"message": "Post added successfully"}), 201
    posts = Post.query.all()
    return jsonify([{"id": p.id, "title": p.title, "content": p.content} for p in posts])

@app.route('/api/events', methods=['GET', 'POST'])
def manage_events():
    if request.method == 'POST':
        data = request.json
        new_event = Event(title=data['title'], description=data['description'], date=data.get('date'))
        db.session.add(new_event)
        db.session.commit()
        return jsonify({"message": "Event added successfully"}), 201
    events = Event.query.all()
    return jsonify([{"id": e.id, "title": e.title, "description": e.description, "date": e.date} for e in events])

@app.route('/api/videos', methods=['GET', 'POST'])
def manage_videos():
    if request.method == 'POST':
        data = request.json
        new_video = Video(title=data['title'], description=data.get('description'), url=data.get('url'))
        db.session.add(new_video)
        db.session.commit()
        return jsonify({"message": "Video added successfully"}), 201
    videos = Video.query.all()
    return jsonify([{"id": v.id, "title": v.title, "url": v.url} for v in videos])

@app.route('/api/training', methods=['GET', 'POST'])
def manage_training():
    if request.method == 'POST':
        data = request.json
        new_item = Training(title=data['title'], description=data.get('description'))
        db.session.add(new_item)
        db.session.commit()
        return jsonify({"message": "Training added successfully"}), 201
    items = Training.query.all()
    return jsonify([{"id": i.id, "title": i.title, "description": i.description} for i in items])

@app.route('/api/work', methods=['GET', 'POST'])
def manage_work():
    if request.method == 'POST':
        data = request.json
        new_work = Work(title=data['title'], description=data.get('description'))
        db.session.add(new_work)
        db.session.commit()
        return jsonify({"message": "Work added successfully"}), 201
    works = Work.query.all()
    return jsonify([{"id": w.id, "title": w.title, "description": w.description} for w in works])

if __name__ == '__main__':
    app.run(debug=True, port=5000)
