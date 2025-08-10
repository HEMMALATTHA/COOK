from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def home():
    return render_template("home.html")
@app.route('/allcourse')
def allcourse():
    return render_template("allcourse.html")

@app.route('/about')
def about():
    return render_template("about.html")
@app.route('/bakery')
def bakery():
    return render_template("bakery.html")

@app.route('/cloud')
def cloud():
    return render_template("cloud.html")




@app.route('/contact')
def contact():
    return render_template("contact.html")



@app.route('/login')
def login():
    return render_template("login.html")


@app.route('/signup')
def signup():
    return render_template("signup.html")


@app.route('/forgetpass')
def forgetpass():
    return render_template("forgetpass.html")


@app.route('/enroll')
def enroll():
    return render_template("enroll.html")
@app.route('/success')
def success():
    return render_template("success.html")

if __name__ == '__main__':
    app.run(debug=True)
