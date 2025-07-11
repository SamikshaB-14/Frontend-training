import React from "react";
import ReactDOM from "react-dom/client";

class LifecycleDemo extends React.Component {
  // Constructor - Initializes state and bindings BEFORE component is mounted
  constructor(props) {
    super(props);
    this.state = {
      message: "Hello",
    };
    console.log("constructor(): this method initialize state and bindings");
  }

  // Deprecated: componentWillMount() - Runs right before render() on mount, it was used for last-minute setup
  // this method is deprecated, instead use constructor or componentDidMount
  componentWillMount() {
    console.log("componentWillMount(): Right before first render");
  }

  // render() - this method will renders the JSX. Should be pure, there shouldn't be any methods like http request
  render() {
    console.log("render(): Render method was called");
    return (
      <div>
        <h1>{this.state.message}, Gammastack!</h1>
        <button onClick={() => this.setState({ message: "Hi" })}>
          Change Message
        </button>
      </div>
    );
  }

  // componentDidMount() - Runs once after initial render
  // Use: API calls, subscriptions, DOM access
  componentDidMount() {
    console.log("componentDidMount(): Component mounted. Safe to do side-effects");
  }

  // Deprecated: componentWillReceiveProps() - Runs when parent sends new props (before re-render)
  // it is used to compare old props with new and update state
  // Now replaced by getDerivedStateFromProps()
  componentWillReceiveProps(nextProps) {
    console.log("componentWillReceiveProps(): DEPRECATED - Props changing");
  }

  // shouldComponentUpdate() - Runs before render on update
  // it is used for performance boost - prevent unnecessary re-renders
  shouldComponentUpdate(nextProps, nextState) {
    console.log("shouldComponentUpdate(): Decide whether to re-render or not");
    return true; // default is true
  }

  // Deprecated: componentWillUpdate() - Runs just before re-render
  // which is now replaced by getSnapshotBeforeUpdate()
  componentWillUpdate() {
    console.log("componentWillUpdate(): DEPRECATED - Component will update");
  }

  // componentDidUpdate() - Runs AFTER re-render
  // it is used for DOM operations after update
  componentDidUpdate() {
    console.log("componentDidUpdate(): Component updated");
  }
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<LifecycleDemo />);

export default LifecycleDemo;