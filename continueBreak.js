for(i=0; i<10; i++){
    console.log("Iteration Number",i);
    console.log("Continue condition cheacking..");
    if(i%2===0){
        console.log("This was followed by the condition:",i,"Next Iteration")
        continue;
    }
    else if(i>=6){
        break;
    }
    console.log("this condition was not followed by:",i,"Even number can't br here. Next Iteration");
    /**
     * even numbers can't reach at line 11
     * because continue force it to skip everything below
     * and start next iteration
    */


    /**
     * loop might be run through 0 to 9
     * but it stoped in 7
     * because of line 8
     * at there when break hited the full loop was stoped
     * not only the iteration
    */


    /**
     * Break ----> Stop the whole loop when hited
     * Continue -----> Stop the iteration when hited
    */
}