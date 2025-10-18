import React, { Component } from "react";
import "./App.css";
import * as d3 from "d3"

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {wordFrequency:[]};
  }
  componentDidMount() {
    this.renderChart();
  }

  componentDidUpdate() {
    this.renderChart();
  }

  getWordFrequency = (text) => {
    const stopWords = new Set(["the", "and", "a", "an", "in", "on", "at", "for", "with", "about", "as", "by", "to", "of", "from", "that", "which", "who", "whom", "this", "these", "those", "it", "its", "they", "their", "them", "we", "our", "ours", "you", "your", "yours", "he", "him", "his", "she", "her", "hers", "it", "its", "we", "us", "our", "ours", "they", "them", "theirs", "I", "me", "my", "myself", "you", "your", "yourself", "yourselves", "was", "were", "is", "am", "are", "be", "been", "being", "have", "has", "had", "having", "do", "does", "did", "doing", "a", "an", "the", "as", "if", "each", "how", "which", "who", "whom", "what", "this", "these", "those", "that", "with", "without", "through", "over", "under", "above", "below", "between", "among", "during", "before", "after", "until", "while", "of", "for", "on", "off", "out", "in", "into", "by", "about", "against", "with", "amongst", "throughout", "despite", "towards", "upon", "isn't", "aren't", "wasn't", "weren't", "haven't", "hasn't", "hadn't", "doesn't", "didn't", "don't", "doesn't", "didn't", "won't", "wouldn't", "can't", "couldn't", "shouldn't", "mustn't", "needn't", "daren't", "hasn't", "haven't", "hadn't"]);
    const words = text.toLowerCase().replace(/[.,/#!$%^&*;:{}=_`~()]/g, "").replace(/\s{2,}/g, " ").split(" ");
    const filteredWords = words.filter(word => !stopWords.has(word));
    return Object.entries(filteredWords.reduce((freq, word) => {
      freq[word] = (freq[word] || 0) + 1;
      return freq;
    }, {}));
  }


  renderChart() {
    const data = this.state.wordFrequency.sort((a,b)=>b[1]-a[1]).slice(0,5)
    console.log(data)
    // your code here
    
    const svg = d3.select(".svg_parent");
    const width = 1000;
    const height = 400;
    const margin = { top: 20, right: 20, bottom: 20, left: 20 };

    svg.attr("width", width).attr("height", height);

    const maxFreq = data.length > 0 ? data[0][1] : 1;
    const minFreq = data.length > 0 ? data[data.length - 1][1] : 1;

    const fontSizeScale = d3.scaleLinear()
      .domain([minFreq, maxFreq])
      .range([20, 80]);

    const xScale = d3.scaleLinear()
      .domain([0, 4])
      .range([margin.left + 150, width - margin.right - 50]); 

    const CENTER_Y_POS = height / 2;

    const textElements = svg.selectAll("text")
      .data(data, d => d[0]);

    textElements.exit()
      .transition()
      .duration(750)
      .attr("fill-opacity", 0)
      .remove();

    const newTextElements = textElements.enter().append("text")
      .attr("class", "word-text")
      .attr("text-anchor", "middle") 
      .attr("dominant-baseline", "baseline")
      .text(d => d[0])
      .attr("font-size", "0px") 
      .attr("x", (d, i) => xScale(i))
      .attr("y", CENTER_Y_POS) 
      .attr("fill-opacity", 0);

    textElements.merge(newTextElements)
      .text(d => d[0])
      .transition()
      .duration(2000)
      .attr("fill-opacity", 1)
      .attr("font-family", "Times New Roman, serif") 
      .attr("font-weight", "bold") 
      .attr("text-anchor", "middle") 
      .attr("dominant-baseline", "baseline")
      .attr("x", (d, i) => xScale(i))
      .attr("y", CENTER_Y_POS) 
      .attr("font-size", d => `${fontSizeScale(d[1])}px`);
  }

  render() {
    return (
      <div className="parent">
        <div className="child1" style={{width: 1000 }}>
        <textarea type="text" id="input_field" style={{ height: 150, width: 1000 }}/>
          <button type="submit" value="Generate Matrix" style={{ marginTop: 10, height: 40, width: 1000 }} onClick={() => {
                var input_data = document.getElementById("input_field").value
                this.setState({wordFrequency:this.getWordFrequency(input_data)})
              }}
            > Generate WordCloud</button>
        </div>
        <div className="child2"><svg className="svg_parent"></svg></div>
      </div>
    );
  }
}

export default App;