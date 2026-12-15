const LinkedList = require('./linkedList')

const list = new LinkedList();

list.append("boy");
list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");


console.log(list.at(0));
console.log(list.at(1));
console.log(list.at(2));
console.log(list.at(3));
console.log(list.size());
console.log(list.findIndex("parrot"));

console.log(list.toString());