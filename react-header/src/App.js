import React from "react";
import {Link,BrowserRouter} from 'react-router-dom'

const App = ({name})=>(
    <BrowserRouter>
        <header>
            <h1>{name}</h1>
            <nav>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/single">Single</Link>
                    </li>
                     <li>
                        <Link to="/multiples">react-multiples</Link>
                    </li>
                     <li>
                        <Link to="/lazy">react-lazy</Link>
                    </li>
                    <li>
                        <Link to="/route">react-route</Link>
                    </li>
                </ul>
            </nav>
        </header>
    </BrowserRouter>
)

export default App