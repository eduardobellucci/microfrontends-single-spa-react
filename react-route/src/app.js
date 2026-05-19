import React,{useState} from "react";
import Parcel from 'single-spa-react/parcel'
import {v4 as uuid} from 'uuid'
import {emitEvent} from '@mc/utils'
const App = ({name})=>{

    const[tasks,updateTasks]=useState('')

    const hendleChange=event =>{
        updateTasks(event.target.value)
    }

    const handleSubmit=event =>{
        event.preventDefault()
        console.log('Salvando...')
        emitEvent( '@mc/react-route/todo/add-task',{ id:uuid(),
                describe: tasks,})
       
        updateTasks('')
    }
    return(
        <>
        <h1>{name}</h1>
        <form onSubmit={handleSubmit}>
            <input onChange={hendleChange} value={tasks}/>
            <button>add</button>
        </form>
<Parcel
  config={() => import("@mc/react-parcel")}
/>

        </>
    )
}

export default App