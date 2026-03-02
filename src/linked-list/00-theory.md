A linked list is a linear data structure compose of nodes

Each node contains:
    - A value
    - A reference to the next node
Visually:
    [10 | *] -> [20 | *] -> [30 | *] -> null

** unlike arrays
    -   x Memory is not contiguos
    -   x No direct index access
    -   / Efficient insertios if you already have the reference


Operation                       Complexity

Access by index                 O(n)
Insert at head                  O(1)
Insert at tail(no tail ref)     O(n)
Insert when node known          O(1)

Types of linked list

1. Singly linked list
    Each node points only to the next node
    Example: A -> B -> C -> null
    Real Use Cases:
        Simple stack implementations
        Basic History Tracking
        Stream Processing
        Memory-efficient sequences
    How to code?: check 01-single-linked-list

