export default function Home() {
	return (
		<div>
			<h1 className="text-4xl text-center mt-4">Forum dla młodych</h1>
			<div className="max-w-3xl mx-auto rounded-2xl shadow-md border border-gray-200 bg-linear-to-br from-light-primary/10 via-light-quaternary/10 to-light-tertiary/10 transform transition-all duration-200 hover:scale-[1.01] hover:shadow-lg p-5 mb-4 mt-5">
				<h3 className="text-2xl">Dlaczego to forum powstało?</h3>
				<p>
					Żyjemy w czasach w których praktycznie wszystko czym podzielimy się w internecie jest oceniane.{" "}
					<br />
					Internemtem rządzą polubenia, serduszka itp. Po co to właściwie? <br />Z tego powodu u wielu osób
					powstaje strach przed udzielaniem się w internecie, "czy mogę o to zapytać?", "czy nie wyjdę na
					głupiego/głupią?" <br />
					Nie powinno tak być. Internet to miejsce gdzie moglibyśmy zapytać o radę bez tego strachu.
				</p>
				<h3 className="text-2xl mt-5">Dlaczego akurat dla młodych?</h3>
				<p>
					Istnieje drugi powód. Młodzi, na pewno słyszeliście teksty "bo ty jesteś młody/a to co ty możesz
					wiedzieć", <br />
					"jesteś młody/a nie znasz życia", i znane "jesteś młody to co za problemy możesz mieć?" <br />
					Drugi powód jest taki że na innych forach często udzielają się takie osoby. <br />
					Nie powinno tak być, młodzi też mają swoje problemy!
				</p>

				{/* <h3 className="text-2xl mt-5">Dlaczego nie widzę mojego postu/komentarzu?</h3>
				<p>
					Początkowo każdy post/komentarz jest weryfikowany, nie posiadamy żadnych kont więc trzeba sprawdzać
					treści czy zawierają hejt albo spam. <br />
					Jeśli powstaną późniejsze wersje forum prawdopodobnie zostanie to zamienione.
				</p> */}

				<h3 className="text-2xl mt-5">Czy mogę zgłosić jakieś sugestie?</h3>
				<p>
					Oczywiście! Najprostrzym sposobem jest jeśli utworzysz post zaczynający się z "@SUGESTIA@", znaki
					"@" możesz pominąć ale pomaga mi to zauważyć czy jest to normalny post to weryfikacji czy sugestia!
				</p>
			</div>
		</div>
	);
}
