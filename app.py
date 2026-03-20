from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    # Отдаем главную страницу
    return render_template('index.html')

if __name__ == '__main__':
    # Порт 8080 важен для Amvera по умолчанию
    app.run(host='0.0.0.0', port=80)
