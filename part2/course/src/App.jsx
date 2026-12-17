import { useState } from 'react'

function App() 
{
	const co = [
		{
			h: "Part2: A",
			zad: 5
		}
	]

	return (
		<section>
			<Co co={co} nag="Kurs"/>
		</section>
	)
}

function Co(props)
{
	return (
		<div>
			<section>
				<h1>{props.nag}</h1>
			</section>
			<h1>{props.co[0].h}</h1>
			<span>Ilość zadań: {props.co[0].zad}</span>
			<div>
				<p />
				<section>
					<h2>Suma zadań: {(() => { let sum = 0; for(let i = 0; i < props.co.length; ++i){ sum += props.co[i].zad; } return sum;})()}</h2>
				</section>
			</div>
		</div>
	)
}

export default App
