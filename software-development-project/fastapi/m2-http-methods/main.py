from fastapi import FastAPI, Path, HTTPException
import json

app = FastAPI()


def load_data():
    with open("students.json", "r") as f:
        data = json.load(f)
    return data


@app.get("/")
def hello():
    return "Its a student management system!!"


@app.get("/view")
def view_students():
    data = load_data()
    return data


@app.get("/view/{student_id}")
def view_student_by_id(
    student_id: str = Path(..., description="Student id for student", example="S001")
):
    data = load_data()

    if student_id in data:
        return data[student_id]
    else:
        raise HTTPException(404, "Student not found")
