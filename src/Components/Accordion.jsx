import { useState } from "react";
import data from "./data";
import "./Accordion.css";

export default function Accordion() {
  const [selected, setSelected] = useState(null);
  const [enableMulti, setEnableMulti] = useState(false);
  const [multiple, setMultiple] = useState([]);

  const handleSingleSelection = (getCurrentId) => {
    setSelected(getCurrentId === selected ? null : getCurrentId);
  };

  const handleMultipel = (getCurrentId) => {
    let copyMultiple = [...multiple];
    const findIndexOfCurrentId = copyMultiple.indexOf(getCurrentId);
    console.log(findIndexOfCurrentId);
    if (findIndexOfCurrentId === -1) copyMultiple.push(getCurrentId);
    else copyMultiple.splice(findIndexOfCurrentId, 1);
    setMultiple(copyMultiple);
  };
  console.log();

  return (
    <div className="wrapper">
      <button onClick={() => setEnableMulti(!enableMulti)}>
        {enableMulti ? "Enable MultiSelection" : "Disable MultiSelection"}
      </button>
      <div className="accordion">
        {data && data.length > 0 ? (
          data.map((dataItem, index) => (
            <div key={index} className="item">
              <div
                onClick={
                  enableMulti
                    ? () => handleMultipel(dataItem.id)
                    : () => handleSingleSelection(dataItem.id)
                }
                className="title"
              >
                <h3>{dataItem.name}</h3>
                <span>+</span>
              </div>

              {enableMulti
                ? multiple.indexOf(dataItem.id) !== -1 && (
                    <div className="content">{dataItem.Email}</div>
                  )
                : selected === dataItem.id && (
                    <div className="content">{dataItem.Email}</div>
                  )}

              {/* {selected === dataItem.id ||
              multiple.indexOf(dataItem.id) !== -1 ? (
                <div className="content">{dataItem.Email}</div>
              ) : null} */}
            </div>
          ))
        ) : (
          <div>no data found</div>
        )}
      </div>
    </div>
  );
}
