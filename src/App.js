import './App.css';
import{ Component } from 'react'
import MyHeader from './component/Myheader';
import MyNav from './component/Mynav';
import MyArticle from './component/Myaritcle';





 class App extends Component {
  constructor(props){
    super(props);
    this.state = {
      subject : {
        title : "프론트엔드 개발자 업무",
        desc : "기본언어인 html, css, javascipt 부터 학습합니다",
      },
      menus : [
        {id : 1, title: "UI/UX 개발", desc : "사용자 인터페이스"},
        {id : 2, title: "재사용이 가능", desc : "웹사이트 이용하면"},
        {id : 3, title: "3번째 타이틀", desc : "3번째 내용"}

      ]

    }
  }

  render() {
    return (
      <div className="App">
          <MyHeader title={this.state.subject.title} desc={this.state.subject.desc} ></MyHeader>
          <MyNav data={this.state.menus}></MyNav>
          <MyArticle></MyArticle>
          <MyArticle></MyArticle>
      </div>
    )
  }
}

export default App;