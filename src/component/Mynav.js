
import React, { Component } from 'react'

class MyNav extends Component{
  render(){
    let lists = [];
    console.log(this.props.data);
    let data = this.props.data; 
    // let i = 0;
    // while(i < data.length){
    //     lists.push(
    //         <li key={data[i].id} ><a href="/" data-id="" >{data[i].title}</a></li>
    //     );
    //     i += 1;
    // }
    data.forEach( item => {
        lists.push(
            <li key={item.id} ><a href="/" data-id="" >{item.title}</a></li>
        ); 
    })

    return(
      <nav>
        <ul>
            {lists}
        </ul>
      </nav>
    )
  }
}

export default MyNav;