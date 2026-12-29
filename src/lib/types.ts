export interface Pagination {
	page: number;
	per_page: number;
	total: number;
}

export interface EventItem {
	id: number;
	title: string;
	event_date: string;
	location: string;
	price: number;
	quota: number;
	quota_remaining: number;
}

export interface EventList {
	data: EventItem[];
	meta: Pagination;
}

export interface OrderItem {
	id: number;
	user_id: number;
	user_name: string;
	user_email: string;
	event_id: number;
	event_title: string;
	quantity: number;
	total_amount: number;
	status: string;
	payment_status: string;
	payment_proof: string | null;
	verified_at: string | null;
	verification_note: string | null;
	expires_at: string | null;
	created_at: string;
}

export interface OrderList {
	data: OrderItem[];
	meta: Pagination;
}

export interface OrderDetail {
	data: OrderItem;
}

export interface UserItem {
	id: number;
	name: string;
	email: string;
	role: string;
	is_active: boolean;
	created_at: string;
}

export interface UserList {
	data: UserItem[];
	meta: Pagination;
}

export interface SalesTotals {
	orders: number;
	revenue: number;
	tickets: number;
}

export interface SalesEvent {
	event_id: number;
	title: string;
	orders: number;
	revenue: number;
	tickets: number;
}

export interface SalesReport {
	from: string;
	to: string;
	totals: SalesTotals;
	events: SalesEvent[];
}

export interface LoginResponse {
	token: string;
	user: {
		id: number;
		name: string;
		email: string;
		role: string;
	};
}
