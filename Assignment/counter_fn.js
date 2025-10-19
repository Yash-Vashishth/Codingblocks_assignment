function counter() {
    var count = 0;
    
    function increment() {
        count = count + 1;
        console.log(count);
    }

    function decrement() {
        count = count - 1;
        console.log(count);
    }

    function getCount() {
        return count;
    }

    module.exports = [increment, decrement, getCount];
    
}

const useCount = counter();
