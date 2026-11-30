/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let map=new Map()
    let count=0
    let start=0
    for(var i=0;i<s.length;i++){
        if(map.has(s[i])&&map.get(s[i])>=start){
            start=map.get(s[i])+1
            
        }
        map.set(s[i],i)
        count=Math.max(count,i-start+1)
        
    }
    console.log(count)
    return count
    
};