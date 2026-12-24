

function Pagination(items, page, pageSize) {
    const totalItem = items.length
    const totalPages = Math.max(1,
        Math.ceil(totalItem / pageSize)
    )
    const currentPage = Math.min(
        Math.max(page,1),
        totalPages
    )
    const startIdexa = (currentPage - 1) * pageSize;
    
    const endIndex = startIdexa + pageSize;

    const result = {
        items: items.slice(startIdexa, endIndex),
        page: currentPage,
        totalPages,
        totalItem
    }
    console.log(result);

    return result

    // console.log(Math.max(-5, 1));
    // console.log(Math.min(10, 5));
    // console.log(totalItem)10
    // console.log(10 / 3);

}
Pagination([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 2,3);

export default Pagination








        // const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        // const page = 2;
        // const pageSize = 3;
        
        
        // console.log(items.length) //10
        // const totalItem = items;
        // console.log(totalItem); // 10 and (1,10)
        
        // const totalPages = Math.max(1, 
        //     Math.ceil(totalItem / pageSize) // 3.333333333
        // );
        // console.log(10/3);
        // console.log(Math.ceil(10/3));
        // console.log(totalPages);
        
        // const currentPage = Math.min(
        //     Math.max(page,1), // 4
        //     totalPages
        // );
        // console.log(Math.max(-5, 1));
        // console.log(Math.min(10, 4));
        // console.log(currentPage);
        
        // const startIndex = (currentPage - 1) * pageSize; //1
        // console.log((2 - 1) * 3);
        // console.log(startIndex); 
        
        // const endIndex = startIndex + pageSize; //6
        // console.log(3 + 3);
        // console.log(endIndex);
        
        // const result = items.slice(3, 6); // 3 to 6
        // console.log(result);