shouldnt the this.notifications.complete() be above this.unsubscribe
Yes! If your intention is to notify all active subscribers that the Subject has completed, this.notifications.complete() should come before the individual unsubscribe() calls.

1. Current order
ngOnDestroy() {

    this.user1?.unsubscribe();
    this.user2?.unsubscribe();

    this.notifications.complete();

}

Here:

User 1 unsubscribes.

User 2 unsubscribes.

The Subject completes.

Problem: Since both users have already unsubscribed, they cannot receive the Subject's completion notification.

2. Better order
ngOnDestroy() {

    this.notifications.complete();

    this.user1?.unsubscribe();
    this.user2?.unsubscribe();

}

Here:

The Subject completes and notifies all active subscribers.

Their subscriptions are terminated.

The explicit unsubscribe() calls are now redundant, but harmless.

3. Do we actually need all three statements?
In your example, you can simply write:

ngOnDestroy() {
    this.notifications.complete();
}

Calling complete() terminates the Subject's active subscriptions.

Remember the difference:

complete() → Notifies active subscribers that the Subject has finished.

unsubscribe() → Cancels an individual subscription without sending a completion notification.

So, use complete() when you want to finish the Subject and notify its subscribers. Use individual unsubscribe() when you want to disconnect a particular subscriber.