/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {


    let i=0
    let j=height.length-1
    let max=0
    while(i<j){
        let tempmax=Math.min(height[i],height[j])*(j-i)
        console.log(tempmax,i,j)
        if(height[i]<height[j]){
            i++
        }
        else{
            j--
        }
        max=Math.max(tempmax,max)
    }
    return max
    
};