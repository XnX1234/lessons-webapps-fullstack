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
			<section>
				<h1>Cytat dnia</h1>
				{(() => {
					let num = randNum(store.length);
					let returnv = store[num].text + String.fromCharCode(8212);

					if(store[num].author == null)
					{return returnv + ("Autor Nieznany");} 
					return returnv + (store[num].author);
					})()
				}
			</section><p /><p />
			<span><br />
				<h2>Cytat:</h2>
			</span>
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

function randNum(range)
{
	let data = new Date();
	let num = data.getDay();
	let i = 0;

	if(num % 3 == 0) { num **= 1.67; } else if(num % 2 == 0) { num += 11; } else { num += 67; }

	while(num >= range && i < 100)
	{
		num = num / 2; num = Math.trunc(num);
		i++;
	}
	if(num >= range)
	{
		return 0;
	}
	else
	{
		return num;
	}
}

export default App