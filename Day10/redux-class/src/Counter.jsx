import React, { Component } from "react";
import { connect } from "react-redux";
import { increment, decrement } from "./actions/counterActions";

class Counter extends Component {
  render() {
    const { count, increment, decrement } = this.props;

    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>Redux Counter (Class Component)</h1>
        <h2>{count}</h2>
        <button onClick={increment} style={{ margin: "5px" }}>Increment</button>
        <button onClick={decrement} style={{ margin: "5px" }}>Decrement</button>
      </div>
    );
  }
}

// map Redux state to props
const mapStateToProps = (state) => ({
  count: state.counter.count
});

// map Redux actions to props
const mapDispatchToProps = {
  increment,
  decrement
};

// connect Redux to class component
export default connect(mapStateToProps, mapDispatchToProps)(Counter);
