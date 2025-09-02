import { useState } from 'react';

const Home = () => {

    const [name, setName] = useState("Mario");
    const [age, setAge] = useState(21);

    const handleClick = ()=> {
        setName("Luigi");
        setAge(22);
    }

    return (
        <div className="Home">
            <h2>Homepage</h2>
            <p>{ name } is { age } years old</p>
            <button onClick={handleClick}>Click me</button>
        </div>
     );
}

export default Home;