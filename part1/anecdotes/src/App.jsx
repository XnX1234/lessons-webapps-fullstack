import { useState } from 'react'

function App() 
{
	let [store, updater] = useState([
		{ text: "Podgardle srardle, a co wy nie macie podbródka? Lepiej mieć dwa podbródki, niż być człowiekiem o dwóch twarzach.", 
			votes: 0,
			author: "Klaudeliza"}, 
		{ text: "jjj", 
			votes: 0}]);

	let [number, numberF] = useState(0);

	return (
		<div>
			<span>
				{store[number].text} &#8212; {
					(() => {
						if(store[number].author == null)
						{return ("Autor Nieznany");} 
						return (store[number].author);
					})()
				}
			</span><p />
			<span>
				Poleca: {store[number].votes}
			</span>
			<section>
				<h3>Poleć</h3>
				<span>
					<button onClick={() => { let tmp = [...store]; tmp[number].votes += 1; updater(tmp)}}>Polecam !!!</button>
				</span>
			</section>
			<section>
				<span>
					<button onClick={() => { numberF(number + 1); if((number +2) > store.length) { numberF(0) } }}>Następne</button>
				</span>
			</section>
		</div>
	)
}

export default App