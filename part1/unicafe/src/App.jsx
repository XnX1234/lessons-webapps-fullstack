import { useState } from 'react'

function App() {
	let [opinion, opinionF] = useState([]);
	return (
		<div>
			<h1>Zostaw opinie</h1>
			<br />
			Od 0 do 10: <input type='number' min='0' max='10' id='getOpinion'></input>
			<br />
			<button onClick={() => 
				{
					let get = document.getElementById("getOpinion").value;
					if(Number(get) != 10)
					{
						let out = document.getElementById("outputOpinia");
						out.setAttribute("style", "color: red;")
						out.innerText = "Coś poszło nie tak...";
						return;
					}
					else
					{
						let out = document.getElementById("outputOpinia");
						out.innerText = "Udało się";
						opinionF([...opinion, ("Użytkownik " + get + "\/10")]);
					}
				}
			}>Zatwierdź</button><font id="outputOpinia"></font>
			<p />
			<p />
			<h2>Opinie:</h2>
			{
				opinion.map(
					(opi) => {
						return (
							<div>
								<p /><span>{opi}</span>
							</div>
						)
					}
				)
			}
		</div>
	)
}

export default App
