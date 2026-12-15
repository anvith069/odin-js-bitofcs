const HashMap = require("./hashMap");
const assert = require("node:assert/strict");

const test = new HashMap();

// Initial state
assert.equal(test.length(), 0);
assert.equal(test.capacity, 16);

// Insert 12 unique keys
const data = [
    ["apple", "red"],
    ["banana", "yellow"],
    ["carrot", "orange"],
    ["dog", "brown"],
    ["elephant", "gray"],
    ["frog", "green"],
    ["grape", "purple"],
    ["hat", "black"],
    ["ice cream", "white"],
    ["jacket", "blue"],
    ["kite", "pink"],
    ["lion", "golden"]
];

for (const [key, value] of data) {
    test.set(key, value);
}

assert.equal(test.length(), 12);
assert.equal(test.capacity, 16);

console.log("Initial insertion passed");

// Overwrite existing keys
test.set("apple", "green");
test.set("banana", "brown");

assert.equal(test.get("apple"), "green");
assert.equal(test.get("banana"), "brown");
assert.equal(test.length(), 12);
assert.equal(test.capacity, 16);

console.log("Overwrite passed");

// Trigger resizing
test.set("moon", "silver");

assert.equal(test.length(), 13);
assert.equal(test.capacity, 32);
assert.equal(test.arr.length, 32);
assert.equal(test.get("moon"), "silver");

console.log("Resizing passed");

// Verify old entries survived resizing
for (const [key, value] of data) {
    if (key === "apple") {
        assert.equal(test.get(key), "green");
    } else if (key === "banana") {
        assert.equal(test.get(key), "brown");
    } else {
        assert.equal(test.get(key), value);
    }
}

console.log("Rehashing passed");

// Overwrite after resizing
test.set("moon", "white");

assert.equal(test.get("moon"), "white");
assert.equal(test.length(), 13);
assert.equal(test.capacity, 32);

// Test get and has
assert.equal(test.get("unknown"), undefined);
assert.equal(test.has("apple"), true);
assert.equal(test.has("unknown"), false);

console.log("Get and has passed");

// Test remove
assert.equal(test.remove("apple"), true);
assert.equal(test.has("apple"), false);
assert.equal(test.get("apple"), undefined);
assert.equal(test.length(), 12);

assert.equal(test.remove("unknown"), false);
assert.equal(test.length(), 12);

console.log("Remove passed");

// Test keys, values and entries
assert.equal(test.keys().length, 12);
assert.equal(test.values().length, 12);
assert.equal(test.entries().length, 12);

assert.ok(test.keys().includes("moon"));
assert.ok(test.values().includes("white"));

for (const [key, value] of test.entries()) {
    assert.equal(test.get(key), value);
}

console.log("Keys, values and entries passed");

// Explicit collision test
const collision = new HashMap();

assert.equal(collision.hash("Aa"), collision.hash("BB"));

collision.set("Aa", 1);
collision.set("BB", 2);

assert.equal(collision.get("Aa"), 1);
assert.equal(collision.get("BB"), 2);
assert.equal(collision.length(), 2);

collision.remove("BB");

assert.equal(collision.get("Aa"), 1);
assert.equal(collision.has("BB"), false);
assert.equal(collision.length(), 1);

console.log("Collision handling passed");

// Test clear
test.clear();

assert.equal(test.length(), 0);
assert.equal(test.keys().length, 0);
assert.equal(test.values().length, 0);
assert.equal(test.entries().length, 0);
assert.equal(test.capacity, 32);
assert.equal(test.has("moon"), false);

console.log("Clear passed");

console.log("\nALL TESTS PASSED");