import "./App.css";

// Example payload coming from the glyph parser.
const demoJson =
  '{"tag":"Blog","content":"","attributes":[{"name":"title","value":"Blog"}],"children":[{"tag":"Header","content":"asfdsdf asdf","attributes":[],"children":null},{"tag":"Paragraph","content":"asdfsd","attributes":[],"children":null}]}';

const attributesToProps = (attributes = []) => {
  return attributes.reduce((acc, attr) => {
    if (attr?.name) {
      acc[attr.name] = attr.value;
    }
    return acc;
  }, {});
};

const renderGlyph = (node, key = "root") => {
  if (!node || typeof node !== "object" || Object.keys(node).length == 0) {
    return null;
  }

  const { tag, content = "", attributes = [], children = [] } = node;
  const props = attributesToProps(attributes);
  const childElements = (children || []).map((child, idx) =>
    renderGlyph(child, `${key}-${idx}`)
  );

  switch (tag) {
    case "Blog": {
      const title = props.title || "Untitled Blog";
      return (
        <article key={key} className="glyph-blog">
          <h1>{title}</h1>
          {content ? <p>{content}</p> : null}
          {childElements}
        </article>
      );
    }
    case "Header":
      return (
        <h2 key={key} {...props}>
          {content || childElements}
        </h2>
      );
    case "Paragraph":
      return (
        <p key={key} {...props}>
          {content || childElements}
        </p>
      );
    default:
      return (
        <div key={key} {...props}>
          {content}
          {childElements}
        </div>
      );
  }
};

function App() {
  const parsed = JSON.parse(demoJson);

  return (
    <div className="App">
      <div>{renderGlyph(parsed)}</div>
    </div>
  );
}

export default App;
