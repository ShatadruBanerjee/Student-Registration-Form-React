import React, { Component } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import "./StudentForm.css";

class StudentForm extends Component {

  constructor(props){
    super(props);
    this.state = {
      submittedData: null
    };
  }

  validate = (values) => {
    let errors = {};

    if (!values.name) {
      errors.name = "Name is required";
    }

    if (!values.email) {
      errors.email = "Email is required";
    } 
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
      errors.email = "Invalid email format";
    }

    if (!values.qualification) {
      errors.qualification = "Qualification is required";
    }

    return errors;
  };

  handleSubmit = (values, { resetForm }) => {
    this.setState({ submittedData: values });
    resetForm();
  };

  render() {
    return (
      <div className="form-container">

        <h2>Student Registration Form</h2>

        <Formik
          initialValues={{
            name: "",
            email: "",
            qualification: ""
          }}
          validate={this.validate}
          onSubmit={this.handleSubmit}
        >

          <Form>

            <div className="form-group">
              <label>Name</label>
              <Field type="text" name="name" />
              <ErrorMessage name="name" component="div" className="error"/>
            </div>

            <div className="form-group">
              <label>Email</label>
              <Field type="email" name="email" />
              <ErrorMessage name="email" component="div" className="error"/>
            </div>

            <div className="form-group">
              <label>Qualification</label>
              <Field type="text" name="qualification" />
              <ErrorMessage name="qualification" component="div" className="error"/>
            </div>

            <button type="submit">Register</button>

          </Form>

        </Formik>

        {this.state.submittedData && (
          <div className="result">

            <h3>Student Data</h3>

            <p>
              <b>Name:</b> {this.state.submittedData.name}
            </p>

            <p>
              <b>Email:</b> {this.state.submittedData.email}
            </p>

            <p>
              <b>Qualification:</b> {this.state.submittedData.qualification}
            </p>

          </div>
        )}

      </div>
    );
  }
}

export default StudentForm;