function App() {
  return (
    <div>
      <label htmlFor="metric" className="btn-radio">
        <input type="radio" name="unit" id="metric" />
      </label>
      <label htmlFor="imperial" className="btn-radio">
        <input type="radio" name="unit" id="imperial" />
      </label>
    </div>
  );
}

export default App;
