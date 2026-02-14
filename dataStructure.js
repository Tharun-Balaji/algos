// const { model } = require("mongoose");

/**
 * Node class for the doubly linked list implementation of Deque
 * Each node contains a value and pointers to previous and next nodes
 */
class Node {
  constructor(value) {
    this.value = value;    // The actual value stored in the node
    this.prev = null;      // Reference to previous node
    this.next = null;      // Reference to next node
  }
}

/**
 * Deque (Double-ended Queue) implementation using doubly linked list
 * Supports constant time O(1) operations at both ends
 */
class Deque {
  constructor() {
    this.head = null;      // Front of the deque
    this.tail = null;      // Back of the deque
    this.size = 0;         // Number of elements in deque
  }

  /**
   * Add element to front of deque - O(1)
   * Used when we need to add elements with higher priority
   * @param {*} value - Element to add
   */
  addFront(value) {
    const newNode = new Node(value);
    this.size++;

    if (!this.head) {
      // If deque is empty, set both head and tail to new node
      this.head = newNode;
      this.tail = newNode;
      return;
    }

    // Link new node with current head
    newNode.next = this.head;
    this.head.prev = newNode;
    this.head = newNode;
  }

  /**
   * Add element to back of deque - O(1)
   * Used when we need to add elements with lower priority
   * @param {*} value - Element to add
   */
  addBack(value) {
    const newNode = new Node(value);
    this.size++;

    if (!this.tail) {
      // If deque is empty, set both head and tail to new node
      this.head = newNode;
      this.tail = newNode;
      return;
    }

    // Link new node with current tail
    newNode.prev = this.tail;
    this.tail.next = newNode;
    this.tail = newNode;
  }

  /**
   * Remove and return front element - O(1)
   * Used when we need to remove highest priority element
   * @returns {*} Front element or null if empty
   */
  removeFront() {
    if (!this.head) return null;

    const value = this.head.value;
    this.head = this.head.next;
    this.size--;

    if (this.head) {
      // If there are remaining elements, update prev pointer
      this.head.prev = null;
    } else {
      // If deque becomes empty, update tail
      this.tail = null;
    }

    return value;
  }

  /**
   * Remove and return back element - O(1)
   * Used when we need to remove lowest priority element
   * @returns {*} Back element or null if empty
   */
  removeBack() {
    if (!this.tail) return null;

    const value = this.tail.value;
    this.tail = this.tail.prev;
    this.size--;

    if (this.tail) {
      // If there are remaining elements, update next pointer
      this.tail.next = null;
    } else {
      // If deque becomes empty, update head
      this.head = null;
    }

    return value;
  }

  /**
   * Get front element without removing - O(1)
   * @returns {*} Front element or null if empty
   */
  peekFront() {
    return this.head ? this.head.value : null;
  }

  /**
   * Get back element without removing - O(1)
   * @returns {*} Back element or null if empty
   */
  peekBack() {
    return this.tail ? this.tail.value : null;
  }

  /**
   * Check if deque is empty - O(1)
   * @returns {boolean} True if empty, false otherwise
   */
  isEmpty() {
    return this.size === 0;
  }

  /**
   * Get current size of deque - O(1)
   * @returns {number} Number of elements in deque
   */
  getSize() {
    return this.size;
  }

  /**
   * Remove elements from back while predicate is true
   * Used in sliding window to maintain monotonic property
   * @param {Function} predicate - Function that returns boolean
   */
  removeBackWhile(predicate) {
    while (!this.isEmpty() && predicate(this.peekBack())) {
      this.removeBack();
    }
  }
}


/**
 * Priority Queue Class - Implements a binary heap-based priority queue
 * By default, this implements a min-heap (smallest element has highest priority)
 * Can be converted to max-heap by modifying the comparison function
 */
class PriorityQueue {
  /**
   * Constructor initializes the priority queue
   * @param {Function} fn - Custom comparison function. 
   *                       Returns > 0 if a has lower priority than b
   *                       Returns <= 0 if a has higher or equal priority to b
   */
  constructor(fn) {
    // If no comparison function provided, default to min-heap behavior
    // For max-heap behavior, you could pass in (a, b) => b - a
    this.fn = fn || ((a, b) => a - b);

    // Initialize heap with null at index 0
    // This makes parent-child relationships easier to calculate:
    // For any index i, parent is at Math.floor(i/2)
    // Children are at 2i and 2i+1
    this.heap = [null];
  }

  /**
   * Inserts a new element into the priority queue while maintaining heap property
   * Time Complexity: O(log n) where n is the number of elements
   * @param {*} element - Element to insert (can be any comparable type)
   */
  insert(element) {
    // Add new element to the end of the heap
    this.heap.push(element);

    // If we have more than 1 element (excluding null at index 0)
    if (this.heap.length > 2) {
      // Get the index of the newly added element
      let idx = this.heap.length - 1;

      // Bubble up: Compare with parent and swap if heap property is violated
      // Continue until we reach root or heap property is satisfied
      while (
        idx > 1 && // While we're not at the root
        this.heap[Math.floor(idx / 2)] !== undefined && // Parent exists
        this.fn(this.heap[Math.floor(idx / 2)], this.heap[idx]) > 0 // Parent has lower priority
      ) {
        // Swap current element with its parent using destructuring
        [this.heap[idx], this.heap[Math.floor(idx / 2)]] =
          [this.heap[Math.floor(idx / 2)], this.heap[idx]];

        // Move up to parent's position
        idx = Math.floor(idx / 2);
      }
    }
  }

  /**
   * Removes and returns the highest priority element (root of the heap)
   * Time Complexity: O(log n) where n is the number of elements
   * @return {*} The highest priority element, or null if queue is empty
   */
  remove() {
    // Store the root element to return later
    let smallest = this.heap[1];

    // If we have more than 2 elements (including null at index 0)
    if (this.heap.length > 2) {
      // Move the last element to the root
      this.heap[1] = this.heap[this.heap.length - 1];
      // Remove the last element
      this.heap.pop();

      // Start at the root
      let idx = 1;
      let left = idx * 2;     // Left child index
      let right = idx * 2 + 1; // Right child index

      // Bubble down: Continue while heap property is violated with either child
      while (
        (this.heap[left] !== undefined && this.fn(this.heap[idx], this.heap[left]) > 0) ||
        (this.heap[right] !== undefined && this.fn(this.heap[idx], this.heap[right]) > 0)
      ) {
        // Choose the child with higher priority (smaller value in min-heap)
        // If right child doesn't exist or left child has higher priority
        if (this.heap[right] === undefined ||
          (this.heap[left] !== undefined && this.fn(this.heap[left], this.heap[right]) <= 0)) {
          // Swap with left child
          [this.heap[idx], this.heap[left]] = [this.heap[left], this.heap[idx]];
          idx = left;
        } else {
          // Swap with right child
          [this.heap[idx], this.heap[right]] = [this.heap[right], this.heap[idx]];
          idx = right;
        }

        // Update child indices for next iteration
        left = idx * 2;
        right = idx * 2 + 1;
      }
    }
    // Special case: heap has exactly 2 elements (null and one value)
    else if (this.heap.length === 2) {
      smallest = this.heap.pop();
    }
    // Heap is empty (only contains null)
    else {
      return null;
    }

    return smallest;
  }

  /**
   * Returns the highest priority element without removing it
   * Time Complexity: O(1)
   * @return {*} The highest priority element
   */
  peek() {
    return this.heap[1];
  }

  /**
   * Returns a sorted array of all elements
   * Time Complexity: O(n log n) where n is the elementber of elements
   * Note: This method preserves the original heap state
   * @return {Array} Sorted array of all elements
   */
  sort() {
    const result = [];
    // Save the original heap state
    const originalHeap = [...this.heap];

    // Remove elements one by one to get them in sorted order
    while (this.size() > 0) {
      result.push(this.remove());
    }

    // Restore the original heap state
    this.heap = originalHeap;
    return result;
  }

  /**
   * Returns the elementber of elements in the priority queue
   * Time Complexity: O(1)
   * @return {Elementelementber} Elementelementber of elements (excluding null at index 0)
   */
  size() {
    return this.heap.length - 1;
  }
}


module.exports = {
  PriorityQueue: PriorityQueue,
  Deque: Deque
};