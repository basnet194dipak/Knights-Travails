function validate_moves(a)
{
    if (a < 0 || a > 7)
    {
        return true
    }
    else
    {
        return false
    }
}

function make_move(a,b)
{
    let steps = [
    [-2, -1], [-2, +1],
    [-1, -2], [-1, +2],
    [+1, -2], [+1, +2],
    [+2, -1], [+2, +1]
];

let moves = []

for (let i= 0; i < steps.length; i++)
{
    let [one, two] = steps[i]
    move_a = a + one
    move_b = b + two 

    if (validate_moves(move_a) && validate_moves(move_b))
    {
        moves.push([move_a,move_b])
    }

}
return moves
}

// check if given moves are valid 

function check_valid_moves(src)
{
    let a,b = src

    if (validate_moves(a) && validate_moves(b))
    {
        return true
    }
    else
    {
        return false
    }


}

function BFS(src, dst)
{

    if (check_valid_moves(src) && check_valid_moves(dst))
    {


        let queue = [src]
        let visited = {}

        while (queue.length > 0)
        {
            // get the first elemment in the queue
            let parent = queue[0]

            // if parent is the target then break out of for loop

            // get the number of moves you can reach from parent 

            // add the number of moves to the queue

            // mark parent as key in visited dict and moves as its value

        }
    }

    else{
        return false
    }

}


function get_shortest_path(the_dict)
{
    let shortest_path = []

    // loop through the_dict hash map
    // check the key the value belongs to 
    // the key is new value 
    // add value to shortest path 
    // reverse the shortest path 

    return shortest_path
}