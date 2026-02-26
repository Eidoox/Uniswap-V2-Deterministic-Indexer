import { createChild } from "@uniswapv2-indexer/logger";



const x = createChild({ name: "John", age: 30, city: "New York" });

x.info("Hello, from api!");