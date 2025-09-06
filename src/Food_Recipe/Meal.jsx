import React, { useEffect, useState } from 'react';

const Meal = () => {
    const [mealData, setMealData] = useState([]);
    const [area, setArea] = useState('indian');
     const [inpuData, setInpuData] = useState([]);


    useEffect(() => {
        const fetchDataFormApi = async () => {
            const api = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
            const data = await api.json();

            console.log(data.meals); 

            setMealData(data.meals); 
        };

        fetchDataFormApi();
    }, [area]);

    const  submitHandler = async (e) =>{
       e.preventDefault()
         const api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inpuData}`);
            const data = await api.json();

            console.log("search data =",data); 
            setMealData(data.meals)

            setInpuData('')

    }

    return (
        <>

            <div className='text-center mx-auto p-4 '>
                <button
                    onClick={() => setArea('indian')}
                    type="button" className=" btn btn-outline-primary mx-3 ">Indian</button>
                <button
                    onClick={() => setArea('canadian')}
                    type="button" className="btn btn-outline-warning mx-3">Canadian</button>
                <button
                    onClick={() => setArea('american')}
                    type="button" className="btn btn-outline-light mx-3">American</button>
                <button
                    onClick={() => setArea('thai')}
                    type="button" className="btn btn-outline-info mx-3">Thai</button>
                <button
                    onClick={() => setArea('british')}
                    type="button" className="btn btn-outline-warning mx-3">British</button>
                <button
                    onClick={() => setArea('russian')}
                    type="button" className="btn btn-outline-info mx-3">Russian</button>


            </div>

            <form onSubmit={submitHandler} className='mx-auto text-center '>
                <input className='border-2 border-gray-500 w-[20%]' onChange={(e)=>setInpuData(e.target.value)} type="text" />
            </form>


            <div className='flex  items-center justify-center flex-wrap gap-8 p-10'>
                {mealData.map((data) => (
                    <div className='text-center' key={data.idMeal} >

                        <div className=' '>
                            <img className='w-[250px]  rounded-2xl border-2 border-blue-500' src={data.strMealThumb} alt="" />
                        </div>

                        <h5 className=''>{data.strMeal}</h5>

                    </div>
                ))}
            </div>
        </>
    );
};

export default Meal;
