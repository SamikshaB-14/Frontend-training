import React, { Component } from "react";
import Counter1 from "./component/Counter1";

class App extends Component {
  // Mounting - if anything is loading for the first time
  
  // to initialize varible before running anything else, for that we have constructor
  constructor() {
    super();

    this.variableName = 5;

    this.state={
      count:0
    }
  }
  componentDidMount() {
    console.log("componentDidMount : When component render for the first time.");
    console.log(this.variableName);
  }

  increment() {
    this.setState({count : this.state.count+1})
  }
  decrement() {
    this.setState({count: this.state.count - 1});
  }

  componentWillUnmount() {
    console.log("When we are removing component from the page, Component Removed!")
  }
  render() {
    return (
      <div>
        <h1>Hello Gammastack</h1>
        <h1>{this.state.count}</h1> {/*placed here to remove, upon removing this componentWillUnmount will be executed !  */}
        <Counter1 number={this.state.count}></Counter1>
        <button onClick={this.increment.bind(this)} >Click me To add</button>
        <button onClick={() => {this.decrement()}}>Click me to subtract</button>
      </div>
    )
  }
}

export default App;