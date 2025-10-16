import arrayImg from "./assets/array.svg";
import linkedListImg from "./assets/linkedlist.svg";
import stackImg from "./assets/stack.svg";
import queueImg from "./assets/queue.svg";

export const CORE_CONCEPTS = [
  {
    image: arrayImg,
    title: "Arrays",
    description:
      "Linear data structure storing elements in contiguous memory locations with constant-time access.",
  },
  {
    image: linkedListImg,
    title: "Linked Lists",
    description:
      "Dynamic data structure where elements are linked using pointers, allowing efficient insertion and deletion.",
  },
  {
    image: stackImg,
    title: "Stacks",
    description:
      "LIFO (Last In, First Out) data structure with operations limited to the top element only.",
  },
  {
    image: queueImg,
    title: "Queues",
    description:
      "FIFO (First In, First Out) data structure with insertion at rear and deletion at front.",
  },
];

export const EXAMPLES = {
  arrays: {
    title: "Array Operations",
    description:
      "Arrays provide constant-time access to elements using indices. Common operations include insertion, deletion, searching, and sorting algorithms.",
    code: `
class Array:
    def __init__(self):
        self.data = []
        self.length = 0

    # O(1) - Access element at index
    def get(self, index):
        return self.data[index]

    # O(1) - Insert at end
    def push(self, item):
        self.data.append(item)
        self.length += 1

    # O(n) - Insert at specific index
    def insert(self, index, item):
        self.data.insert(index, item)
        self.length += 1

    # O(n) - Delete element
    def delete(self, index):
        if 0 <= index < self.length:
            self.data.pop(index)
            self.length -= 1

    # O(n) - Search for element
    def search(self, item):
        for i in range(self.length):
            if self.data[i] == item:
                return i
        return -1

    # O(n log n) - Sort array
    def sort(self):
        self.data.sort()

# Example usage
arr = Array()
arr.push(5)
arr.push(3)
arr.push(8)
arr.insert(1, 7)
print(f"Array: {arr.data}")
print(f"Element at index 2: {arr.get(2)}")
arr.delete(1)
print(f"After deletion: {arr.data}")`,
  },
  "linked lists": {
    title: "Linked List Implementation",
    description:
      "Linked lists use nodes with data and pointers to the next element. They allow dynamic memory allocation and efficient insertion/deletion at any position.",
    code: `
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None
        self.size = 0

    # O(1) - Insert at beginning
    def prepend(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node
        self.size += 1

    # O(n) - Insert at end
    def append(self, data):
        new_node = Node(data)
        if not self.head:
            self.head = new_node
        else:
            current = self.head
            while current.next:
                current = current.next
            current.next = new_node
        self.size += 1

    # O(n) - Delete by value
    def delete(self, data):
        if not self.head:
            return False
        
        if self.head.data == data:
            self.head = self.head.next
            self.size -= 1
            return True
        
        current = self.head
        while current.next and current.next.data != data:
            current = current.next
        
        if current.next:
            current.next = current.next.next
            self.size -= 1
            return True
        return False

    # O(n) - Display the list
    def display(self):
        elements = []
        current = self.head
        while current:
            elements.append(current.data)
            current = current.next
        return elements

# Example usage
ll = LinkedList()
ll.append(1)
ll.append(2)
ll.append(3)
ll.prepend(0)
print(f"Linked List: {ll.display()}")
ll.delete(2)
print(f"After deleting 2: {ll.display()}")`,
  },
  stacks: {
    title: "Stack Implementation",
    description:
      "Stacks follow LIFO principle with operations only at the top. Common applications include function calls, expression evaluation, and undo operations.",
    code: `
class Stack:
    def __init__(self):
        self.items = []
        self.top = -1

    # O(1) - Add element to top
    def push(self, element):
        self.top += 1
        self.items.append(element)

    # O(1) - Remove element from top
    def pop(self):
        if self.is_empty():
            return "Stack is empty"
        self.top -= 1
        return self.items.pop()

    # O(1) - View top element
    def peek(self):
        if self.is_empty():
            return "Stack is empty"
        return self.items[self.top]

    # O(1) - Check if empty
    def is_empty(self):
        return self.top == -1

    # O(1) - Get size
    def size(self):
        return self.top + 1

# Example: Balanced parentheses checker
def is_balanced(expression):
    stack = Stack()
    pairs = {'(': ')', '[': ']', '{': '}'}
    
    for char in expression:
        if char in pairs:
            stack.push(char)
        elif char in pairs.values():
            if stack.is_empty() or pairs[stack.pop()] != char:
                return False
    return stack.is_empty()

# Example usage
stack = Stack()
stack.push(1)
stack.push(2)
stack.push(3)
print(f"Stack: {stack.items}")
print(f"Top element: {stack.peek()}")
print(f"Popped: {stack.pop()}")
print(f"Is balanced '()[]{}': {is_balanced('()[]{}')}")`,
  },
  queues: {
    title: "Queue Implementation",
    description:
      "Queues follow FIFO principle with insertion at rear and deletion at front. Used in BFS, task scheduling, and buffering applications.",
    code: `
from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()
        self.size = 0

    # O(1) - Add element to rear
    def enqueue(self, element):
        self.items.append(element)
        self.size += 1

    # O(1) - Remove element from front
    def dequeue(self):
        if self.is_empty():
            return "Queue is empty"
        self.size -= 1
        return self.items.popleft()

    # O(1) - View front element
    def peek(self):
        if self.is_empty():
            return "Queue is empty"
        return self.items[0]

    # O(1) - Check if empty
    def is_empty(self):
        return self.size == 0

    # O(1) - Get size
    def get_size(self):
        return self.size

# Circular Queue for better space utilization
class CircularQueue:
    def __init__(self, capacity):
        self.items = [None] * capacity
        self.capacity = capacity
        self.front = 0
        self.rear = -1
        self.size = 0

    def enqueue(self, element):
        if self.is_full():
            return False
        self.rear = (self.rear + 1) % self.capacity
        self.items[self.rear] = element
        self.size += 1
        return True

    def dequeue(self):
        if self.is_empty():
            return None
        item = self.items[self.front]
        self.front = (self.front + 1) % self.capacity
        self.size -= 1
        return item

    def is_empty(self):
        return self.size == 0

    def is_full(self):
        return self.size == self.capacity

# Example usage
queue = Queue()
queue.enqueue(1)
queue.enqueue(2)
queue.enqueue(3)
print(f"Queue: {list(queue.items)}")
print(f"Front element: {queue.peek()}")
print(f"Dequeued: {queue.dequeue()}")
print(f"Queue after dequeue: {list(queue.items)}")`,
  },
};
