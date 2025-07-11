import PropTypes from "prop-types";

// functional component receiving props 
function Component({ name, age }) {
    // rendering a string that include prop value
    return `In 5 years ${name} will be ${age + 5}`
}

// PropTypes — this checks the *type* of props at runtime

Component.propTypes = {
    name : PropTypes.string, // name must be string 
    age : PropTypes.number, // age must be number
}

export default Component;