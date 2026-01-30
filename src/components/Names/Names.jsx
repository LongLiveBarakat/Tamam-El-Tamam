import React from "react";
import "./Names.scss";

const Names = () => {
  const names = [
    "احمد محمد عبد الوهاب",
    "محمد علي حسن",
    "يوسف محمود عبد الرحمن",
    "عمر احمد عبد الله",
    "مصطفى ابراهيم حسن",
    "كريم محمد عبد العزيز",
    "خالد يوسف عبد الحميد",
    "محمود علي عبد السلام",
    "حسين محمد عبد القادر",
    "عبد الله احمد محمود",
    "صلاح الدين محمود احمد",
    "طارق محمد عبد الفتاح",
    "اشرف علي عبد المنعم",
    "ايمن محمد عبد الرحيم",
    "سامي يوسف عبد الله",
    "ياسين محمود عبد الله",
  ];

  const rightColumn = names.slice(0, 8);
  const leftColumn = names.slice(8);

  return (
    <div className="names">
      <div className="right-column">
        {rightColumn.map((name, index) => (
          <div className="single-name" key={index}>
            <div className="options">
              <button className="takhalof">تخلف</button>
              <button className="mawgod">تمام</button>
            </div>
            <h1>{name}</h1>
          </div>
        ))}
      </div>

      <div className="left-column">
        {leftColumn.map((name, index) => (
          <div className="single-name" key={index}>
            <div className="options">
              <button className="takhalof">تخلف</button>
              <button className="mawgod">تمام</button>
            </div>
            <h1>{name}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Names;
