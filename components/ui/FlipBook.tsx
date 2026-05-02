"use client";

import { useState } from "react";
import "./FlipBook.css";

export default function FlipBook() {
  const [currentPage, setCurrentPage] = useState(0);

  const handlePageClick = (idx: number, evt: React.MouseEvent) => {
    const target = evt.target as HTMLElement;
    
    // Ignore clicks on links
    if (target.closest("a")) return;
    
    // Determine if we clicked the back of a page (to go backward) or front (to go forward)
    const isBack = target.closest(".back");
    const newPage = isBack ? idx : idx + 1;
    
    setCurrentPage(newPage);
  };

  return (
    <div className="book-container" style={{ containerType: "inline-size" }}>
      <div 
        className="book" 
        style={{ "--c": currentPage } as React.CSSProperties}
      >
        {/* Page 1 */}
        <div 
          className="page" 
          style={{ "--i": 0 } as React.CSSProperties}
          onClick={(e) => handlePageClick(0, e)}
        >
          <div className="front cover">
            <h1 className="text-4xl font-bold">FlipBook</h1>
            <p>2024.<br />Second edition</p>
          </div>
          <div className="back">
            <h2 className="text-2xl font-bold">Responsive</h2>
            <p>Fully responsive CSS flip book, thanks to the <code>cqmin</code> unit.</p>
          </div>
        </div>

        {/* Page 2 */}
        <div 
          className="page" 
          style={{ "--i": 1 } as React.CSSProperties}
          onClick={(e) => handlePageClick(1, e)}
        >
          <div className="front">
            <p>Even more, the book height is dicated by the amount of content in the tallest page. The only thing you need to take care of is how much text you put into a page.</p>
          </div>
          <div className="back">
            <img src="https://picsum.photos/id/24/600/600" alt="Img 1" />
          </div>
        </div>

        {/* Page 3 */}
        <div 
          className="page" 
          style={{ "--i": 2 } as React.CSSProperties}
          onClick={(e) => handlePageClick(2, e)}
        >
          <div className="front">
            <h2 className="text-2xl font-bold">JS at its minimum</h2>
            <p>JavaScript is at its minimum. Basically it's only used to set the initial page index and assign click listeners to the pages. Modifies the CSS <b>Var</b> for the <i>current</i> page, and the rest is handled entirely by CSS.</p>
          </div>
          <div className="back">
            <p>Additionally JavaScript allows you to click on an anchor link in your text — without turning the page. You can also have multiple independent flip books in a single document. You're all covered.</p>
          </div>
        </div>

        {/* Page 4 */}
        <div 
          className="page" 
          style={{ "--i": 3 } as React.CSSProperties}
          onClick={(e) => handlePageClick(3, e)}
        >
          <div className="front">
            <img src="https://picsum.photos/id/1073/600/600" alt="Img 2" />
          </div>
          <div className="back cover">
            <h3 className="text-xl font-bold">That's all, folks</h3>
            <p>FlipBook code and content:<br /><a href="#" target="_blank" rel="nofollow">Roko C. Buljan</a><br />Images by: picsum.photos</p>
          </div>
        </div>
      </div>
    </div>
  );
}
