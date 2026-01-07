import { useState } from "react";
import "./App.css";

function App() {
	const [weight, setWeight] = useState("");
	const [height, setHeight] = useState("");

	return (
		<>
			<div className="container">
				<h1>BMI Calculator</h1>
				<form action="">
					<div>
						<label htmlFor="">Weight (kg)</label>
						<input
							type="text"
							placeholder="Enter Weight value"
							value={weight}
							onChange={(e) => setWeight(e.target.value)}
						/>
					</div>
					<div>
						<label htmlFor="">Height (cm)</label>
						<input
							type="text"
							placeholder="Enter Height value"
							value={height}
							onChange={(e) => setHeight(e.target.value)}
						/>
					</div>
					<div>
						<button className="submit-btn" type="submit">
							submit
						</button>
						<button
							className="submit-btn reload-btn"
							type="reset"
							onClick={reload}>
							Reload
						</button>
					</div>
					<div className="center">
						<h2>Your BMI is: </h2>
						<p>{message}</p>
					</div>
				</form>
			</div>
		</>
	);
}

export default App;
