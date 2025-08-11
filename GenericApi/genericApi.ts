// 1. Generic read-only API response interface
interface ApiResponse<T> {
  readonly statusCode: number; // HTTP status code
  readonly success: string;    // "true" or "false"
  readonly data: T;            // Generic type payload
}

// 2. User and Product types
type User = {
  id: number;
  name: string;
  email: string;
};

type Product = {
  id: number;
  name: string;
  price: number;
};

// 3. getUser function returning a generic ApiResponse<User>
function getUser(): ApiResponse<User> {
  return {
    statusCode: 200,
    success: "true",
    data: {
      id: 1,
      name: "Dilna K Vasavan",
      email: "dilna@xminds.com"
    }
  };
}

// 4. getProduct function returning a generic ApiResponse<Product>
function getProduct(): ApiResponse<Product> {
  return {
    statusCode: 200,
    success: "true",
    data: {
      id: 101,
      name: "iPhone",
      price: 150000
    }
  };
}

// Example usage
const userResponse = getUser();
console.log("User Response:", userResponse);

const productResponse = getProduct();
console.log("Product Response:", productResponse);
