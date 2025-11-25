import {animals} from '../assets/animals.js';

export default function ListData({value}){
    const animalList = animals.filter(animal => 
        animal.type.toLowerCase()===value.toLowerCase()
    );

    const rowItems = animalList.map(animal => 
        <tr key={animal.id}>
            <td className='text-start'>
                <img 
                src={animal.img}
                alt={animal.name}
                className='img-thumbnail'
                style={{width: "100px", height: "100px",objectFit: "cover"}}/>
            </td>
            <td className='text-start'>
                {animal.name}
            </td>
            <td className='text-end'>
                {animal.specialty}
            </td>
        </tr>
    );

    return rowItems;
}
