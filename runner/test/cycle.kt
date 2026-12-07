fun detectCycle(head: ListNode?): ListNode? {
    var slow = head; var fast = head
    while (fast != null && fast.next != null) {
        slow = slow!!.next; fast = fast.next!!.next
        if (slow === fast) {
            var a = head
            while (a !== slow) { a = a!!.next; slow = slow!!.next }
            return a
        }
    }
    return null
}
