fun reorderList(head: ListNode?) {
    if (head == null || head.next == null) return
    var slow: ListNode = head; var fast: ListNode = head
    while (fast.next?.next != null) { slow = slow.next!!; fast = fast.next!!.next!! }
    var prev: ListNode? = null; var cur = slow.next; slow.next = null
    while (cur != null) { val n = cur.next; cur.next = prev; prev = cur; cur = n }
    var a: ListNode? = head; var b = prev
    while (b != null) { val an = a!!.next; val bn = b.next; a.next = b; b.next = an; a = an; b = bn }
}
