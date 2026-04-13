import React, { useState } from 'react';

const AccordionItem = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div>
      <button onClick={() => setIsOpen((prev) => !prev)}>
        {title}
        <span>{isOpen ? '-' : '+'}</span>
      </button>

      {isOpen && <div>{children}</div>}
    </div>
  );
};

const Accordion = ({ data }) => {
  return (
    <>
      {data.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          defaultOpen={item.defaultOpen}
        >
          {item.content}
        </AccordionItem>
      ))}
    </>
  );
};

export default Accordion;
