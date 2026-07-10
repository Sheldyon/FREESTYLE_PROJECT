using company.sales as sales from '../db/schema';

service OrderService {
    
    entity Customers as projection on sales.Customers;
    entity Products as projection on sales.Products;
    entity Orders as projection on sales.Orders;
    entity OrderItems as projection on sales.OrderItems;
    entity Statuses as projection on sales.Statuses;
    
    action reject(ID: UUID) returns Orders;
    action resolve(ID: UUID, deliveryDate: Date not null) returns Orders;
}