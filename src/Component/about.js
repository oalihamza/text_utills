import React,{useState} from 'react'

export default function About({ showalert }) {
    const [brighter, setbrighter] = useState({
        background:'black',
        color:'white',
        border:'1px solid white'
    })
    const changedarkmode=()=>{
        if(brighter.background==='white'){
        setbrighter({
        background:'black',
        color:'white',
         border:'1px solid white'
       
        })
        showalert("Background color black successfully","success")
    }
    else
    {
        setbrighter({
          background:'white',
          color:'black',
          border:'1px solid black'
        }) 
           showalert("Background color white successfully","success")
    }
    }
  return (
    <div className="container" style={brighter}>

   <div className="accordion accordion-flush" id="accordionFlushExample">
    <h1 className="my-3">Hi kia hal hy janab</h1>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne" style={brighter}>
        Accordion Item #1
      </button>
    </h2>
    <div id="flush-collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body " style={brighter}>Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> className. This is the first item's accordion body.</div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={brighter}type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
        Accordion Item #2
      </button>
    </h2>
    <div id="flush-collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body" style={brighter}>Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> className. This is the second item’s accordion body. Let’s imagine this being filled with some actual content.</div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={brighter}type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
        Accordion Item #3
      </button>
    </h2>
    <div id="flush-collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body"style={brighter}>Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> className. This is the third item’s accordion body. Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.</div>
    </div>
  </div>
</div> 
<button
  className={`btn ${brighter.background === "black" ? "btn-primary" : "btn-danger"} mt-3 mb-3`}
  onClick={changedarkmode}
>
  {brighter.background === "black" ? "Light Mode" : "Dark Mode"}
</button>

  </div>
  )
}
