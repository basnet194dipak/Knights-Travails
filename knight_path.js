function validate_moves(a)
{
    if (a >= 0 && a <= 7)
    {
        return true
    }
    else
    {
        return false
    }
}

function make_move(position)
{
    let steps = [
    [-2, -1], [-2, +1],
    [-1, -2], [-1, +2],
    [+1, -2], [+1, +2],
    [+2, -1], [+2, +1]
];

let [a,b] = position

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
    let [a,b] = src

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
            let parent = queue.shift()
            // get parent out of queue

            // check if parent is already in visited
            if (parent in visited)
            {
                continue
            }
            else
            {
                // get the number of moves you can reach from parent 

                let valid_moves = make_move(parent)

                // add the number of moves to the queue

                for (let i = 0; i< valid_moves.length; i++)
                {
                    queue.push(valid_moves[i])
                }

                // mark parent as key in visited dict and moves as its value
            
                visited[parent] = valid_moves
            }

            // if parent is the target then break out of for loop
            if (parent[0] === dst[0] && parent[1] === dst[1])
            {
                break
            }

            
        }
        return visited
    }

    else{
        return false
    }

}


function get_shortest_path(the_dict, src, dst)
{

    // console.log(the_dict)
    let target = dst
    let shortest_path = []
    shortest_path.push(target)

    // console.log(src)

    // loop through the_dict hash map
    while (true)
    {
            // check the key the value belongs to 
            // the key is new value as new parent
        let key = Object.keys(the_dict).find(k =>
            the_dict[k].some(pos => pos.join(',') === target.join(','))
        );

        target = key.split(',').map(Number);

        // console.log("check:: ", target)

         // add value to shortest path
        shortest_path.push(target)

        // if (target === src)
        // {
        //     break
        // }

        if (target[0] === src[0] && target[1] === src[1])
        {
            break;
        }

        // let the parent be the new children
        // target = key

    }

    // console.log(shortest_path)

    // shortest_path.push(src)
    // reverse the shortest path 

    shortest_path.reverse()

    return shortest_path
}


function knight_shortest_path(src, dst)
{
    let visited = BFS(src, dst)
    let path = get_shortest_path(visited, src, dst)
    console.log(path)
    // console.log(visited)
}

knight_shortest_path([0,0],[3,3])
knight_shortest_path([3,3],[0,0])
knight_shortest_path([0,0],[7,7])