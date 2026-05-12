# UX States Audit - ShopDash

| Screen | Loading State | Error State | Empty State | Current Behavior |
| :--- | :---: | :---: | :---: | :--- |
| **Orders Dashboard** | ❌ Missing | ❌ Missing | ❌ Missing | Shows a raw JSON dump inside a placeholder "TODO" box. |

## Detailed Gap Analysis

### 1. Orders Dashboard
- **Loading State**: The user sees a dashed border box with raw JSON showing `loading: true`. There is no visual indication of progress (like skeletons).
- **Error State**: If the API fails, the user sees raw JSON showing the error message. No "Retry" button or helpful illustration is present.
- **Empty State**: If no orders are found, the user sees `ordersCount: 0` in a JSON dump. No guidance on how to create the first order.

## Planning Loading States
- **Orders List**: I will use **Skeleton Rows**.
  - *Reasoning*: Skeletons reduce perceived wait time by showing the structure of the data (table rows) before it arrives, which feels more responsive than a generic spinner.

## Planning Error States
- **Message**: "We hit a snag loading your orders. This usually happens due to a temporary connection blip."
- **Action**: A "Retry" button with a refresh icon.

## Planning Empty States
- **Title**: "No orders found"
- **Message**: "It looks like you haven't processed any orders yet. Once a customer makes a purchase, it will appear here."
- **Action**: "Create New Order" CTA button.
