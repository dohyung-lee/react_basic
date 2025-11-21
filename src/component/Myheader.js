
import React, { Component } from 'react'

class MyHeader extends Component{

  render(){
    console.log(this.props);

    return(
      <header>
        <h1 className="logo">{this.props.title}</h1>
         <p>{this.props.desc}</p>
      </header>
    )
  }
}

export default MyHeader;