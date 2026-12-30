import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm();
  const name = watch("name");
  const email = watch("email");
  const onSubmit = (data) => {
    console.log("Registration Data:", data);
    reset();
  };

  return (
    <div className="container">
      <h1>Student Registration</h1>
      <p className="subtitle">
        Fill in your details to register
      </p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Name must contain at least 3 characters"
              }
            })}
          />
          {errors.name && (
            <p className="error">{errors.name.message}</p>
          )}
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address"
              }
            })}
          />
          {errors.email && (
            <p className="error">{errors.email.message}</p>
          )}
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[6-9]\d{9}$/,
                message: "Enter a valid 10-digit mobile number"
              }
            })}
          />
          {errors.phone && (
            <p className="error">{errors.phone.message}</p>
          )}
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must contain at least 8 characters"
              }
            })}
          />
          {errors.password && (
            <p className="error">{errors.password.message}</p>
          )}
        </div>

        <div className="form-group">
          <label>Course</label>
          <select
            {...register("course", {
              required: "Please select a course"
            })}
          >
            <option value="">Select a course</option>
            <option value="Java">Java</option>
            <option value="React">React</option>
            <option value="Python">Python</option>
            <option value="MERN">MERN Stack</option>
          </select>
          {errors.course && (
            <p className="error">{errors.course.message}</p>
          )}
        </div>
        <div className="preview">
          <h3>Live Preview</h3>
          <p>Name: {name || "Not entered"}</p>
          <p>Email: {email || "Not entered"}</p>
        </div>
        <div className="buttons">
          <button type="submit">
            Register
          </button>
          <button
            type="button"
            className="reset"
            onClick={() => reset()}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
export default App;