### Here are the questions : 

### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

### 2. How do you create and insert a new element into the DOM?

### 3. What is Event Bubbling? And how does it work?

### 4. What is Event Delegation in JavaScript? Why is it useful?

### 5. What is the difference between preventDefault() and stopPropagation() methods?





### Answers of the Questions

### 1 -> The main difference is that getElementById and getElementsByClassName are older, specialized tools that only look for one specific attribute, returning either a single element or a "live" collection. On the other hand, querySelector and querySelectorAll are the modern "all-in-ones" that let you use CSS-style syntax (like .class or #id) to find anything. While the older methods can be slightly faster, the query methods are way more flexible and return a NodeList, which is much easier to loop through using modern code.

### 2 -> To get a new element onto the page, you first create it with document.createElement('tag'), then you hook it into the existing structure using a method like appendChild() or prepend(). If you need more control over where it lands like putting it before a specific paragraph you’d use insertBefore() or the more modern insertAdjacentElement(). Essentially, you're just building a piece of the puzzle in memory first, then telling the browser exactly where to snap it into the tree.

### 3 ->  Event bubbling is the way browsers handle nested clicks: when you click an element, the event doesn't just stay there it "bubbles" up like an air bubble in water through all its parent elements. It starts at the specific target you clicked (like a button) and travels all the way up to the <body> and window objects, triggering any click handlers it hits along the way. You can stop this process using event.stopPropagation() if you don't want a parent's logic to fire when you're just trying to interact with a child element.


### 4 -> Event delegation is a technique where you attach a single event listener to a parent element instead of adding individual listeners to every child. Because of event bubbling, any click on a child travels up to the parent, where you can check event.target to see exactly which item was clicked. It’s incredibly useful for performance because it saves memory, and it’s a lifesaver for dynamic content since the listener will automatically work for new child elements added to the DOM later without you having to re-bind anything.

### 5 ->  The main difference is what they actually "stop": preventDefault() cancels the browser's default behavior (like a link opening or a form submitting), while stopPropagation() kills the event's travel up the DOM tree. Use preventDefault() when you want to handle a click yourself without the page reloading or jumping, and use stopPropagation() when you want to click a button inside a container without triggering the container's own click listener. They don't overlap, so you'll often see them used together if you're trying to completely isolate an interaction.