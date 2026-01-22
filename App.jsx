// // console.log("Hiiii");


// const parent=document.getElementById('container');
// const root=ReactDOM.createRoot(parent)
// const h2=React.createElement("h2",{style:{color:"red",fontSize:"50px"}},"Welcome to React Dev");
// const li1=React.createElement("li",{},"Java Programming")
// const li2=React.createElement("li",{},"C++")
// const li3=React.createElement("li",{},"PHP")
// const li4=React.createElement("li",{},"Html")
// const img=React.createElement("img",{src:"https://cdn-imgix.headout.com/media/images/927c06298ca9e52b75488b1f0fcb05b8--0010-21024-dubai-img-worlds-of-adventure-tickets-10.jpg?auto=format&w=510.8727272727273&h=401.4&q=90&ar=14%3A11&crop=faces&fit=crop"})

// const ul=React.createElement("ul",{},li1,li2,li3,li4)
// const div=React.createElement('div',{},h2,img,ul)

// // root.render(ul);
// root.render(div);




// console.log("Hiiii");


// const parent=document.getElementById('container');
// const root=ReactDOM.createRoot(parent)

// const h2="<h2>Hello World</h2>"

// root.render(h2);


//Error occurs in below code-it is sorted by babel//

const parent=document.getElementById('container');
const root=ReactDOM.createRoot(parent)

const h2=<h2>Hello World</h2>;

root.render(h2);