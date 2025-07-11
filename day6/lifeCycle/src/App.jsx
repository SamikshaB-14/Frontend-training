// App.jsx
import React from "react";

class App extends React.Component {
  //constructor(): initialize state and bind handlers
  constructor(props) {
    super(props);
    console.log("constructor: initialize state");

    this.state = {
      name: "",
      email: "",
      submitted: false,
    };

    // Binding 'this' for event handlers
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  //componentDidMount(): runs once after first render
  componentDidMount() {
    console.log("componentDidMount: Form mounted to DOM");
    // Simulate fetching pre-filled data
    // setTimeout(() => this.setState({ name: "John Doe" }), 1000);
  }

  //componentDidUpdate(): runs after every update (state/props)
  componentDidUpdate(prevProps, prevState) {
    if (prevState.submitted !== this.state.submitted && this.state.submitted) {
      console.log("componentDidUpdate: Form was submitted");
    }
  }

  //componentWillUnmount(): runs before component is removed
  componentWillUnmount() {
    console.log("componentWillUnmount: Cleaning up before unmount");
  }

  //handleChange(): controlled input updates
  handleChange(e) {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  }

  //handleSubmit(): form submission logic
  handleSubmit(e) {
    e.preventDefault();
    this.setState({ submitted: true });
    console.log("Form Data:", this.state);
  }

  //render(): UI output
  render() {
    return (
      <div style={{ padding: "20px" }}>
        <h1>React Class Form with Lifecycle</h1>

        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Name: </label>
            <input
              type="text"
              name="name"
              value={this.state.name}
              onChange={this.handleChange}
              required
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <label>Email: </label>
            <input
              type="email"
              name="email"
              value={this.state.email}
              onChange={this.handleChange}
              required
            />
          </div>

          <button style={{ marginTop: "15px" }} type="submit">
            Submit
          </button>
        </form>

        {this.state.submitted && (
          <p style={{ color: "green", marginTop: "10px" }}>
            Form Submitted: {this.state.name} ({this.state.email})
          </p>
        )}
      </div>
    );
  }
}

export default App;
